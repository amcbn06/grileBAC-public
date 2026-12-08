#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("arbore.in");
int n, a[101][101], d[101];

int cel_mai_departat(int start)         // BFS: distante d[], cel mai departe
{
    int coada[101], st = 1, dr = 0;
    for (int i = 1; i <= n; i++) d[i] = -1;
    d[start] = 0;
    coada[++dr] = start;
    while (st <= dr)
    {
        int x = coada[st++];
        for (int y = 1; y <= n; y++)
            if (a[x][y] == 1 && d[y] == -1)
            {
                d[y] = d[x] + 1;
                coada[++dr] = y;
            }
    }
    int best = start;
    for (int i = 1; i <= n; i++)
        if (d[i] > d[best]) best = i;
    return best;
}

int main()
{
    int x, y;
    fin >> n;
    for (int i = 1; i < n; i++)
    {
        fin >> x >> y;
        a[x][y] = a[y][x] = 1;
    }
    int u = cel_mai_departat(1);        // un capat al unui lant maxim
    int v = cel_mai_departat(u);        // celalalt capat
    cout << "diametru: " << d[v] << " (de la " << u << " la " << v << ")\n";
    return 0;
}

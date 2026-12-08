#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("graf.in");
int n, m, a[101][101];

int main()
{
    int x, y;
    fin >> n >> m;
    for (int i = 1; i <= m; i++)
    {
        fin >> x >> y;
        a[x][y] = a[y][x] = 1;          // graf neorientat: matrice simetrica
    }
    for (int i = 1; i <= n; i++)        // gradul lui i = suma liniei i
    {
        int d = 0;
        for (int j = 1; j <= n; j++) d += a[i][j];
        cout << "d(" << i << ")=" << d << "\n";
    }
    return 0;
}

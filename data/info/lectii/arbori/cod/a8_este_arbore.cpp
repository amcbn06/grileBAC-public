#include <fstream>
#include <iostream>
using namespace std;

ifstream fin("graf.in");
int n, m, a[101][101], viz[101];

void dfs(int x)
{
    viz[x] = 1;
    for (int y = 1; y <= n; y++)
        if (a[x][y] == 1 && viz[y] == 0)
            dfs(y);
}

int main()
{
    int x, y;
    fin >> n >> m;
    for (int i = 1; i <= m; i++)
    {
        fin >> x >> y;
        a[x][y] = a[y][x] = 1;
    }
    dfs(1);
    bool conex = true;
    for (int i = 1; i <= n; i++)
        if (viz[i] == 0) conex = false;
    if (conex && m == n - 1) cout << "DA\n";    // conex si exact n-1 muchii
    else cout << "NU\n";
    return 0;
}
